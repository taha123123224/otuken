using System;
using System.Windows.Forms;
using System.Drawing;
using System.IO;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

class Otuken : Form {
    WebView2 web = new WebView2();
    const string home = "https://taha123123224.github.io/otuken/";
    bool full;
    Rectangle normal;
    [STAThread] static void Main() {
        SetProcessDPIAware();
        Application.EnableVisualStyles();
        Application.Run(new Otuken());
    }
    [System.Runtime.InteropServices.DllImport("user32.dll")] static extern bool SetProcessDPIAware();
    void ScreenMode(bool on){
        if(full==on)return;
        full=on;
        if(full){normal=Bounds;FormBorderStyle=FormBorderStyle.None;Bounds=Screen.FromControl(this).Bounds;}
        else{FormBorderStyle=FormBorderStyle.Sizable;Bounds=normal;}
    }
    Otuken(){
        Text="Ötüken";Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        StartPosition=FormStartPosition.CenterScreen;Size=new Size(1100,720);BackColor=Color.FromArgb(26,18,12);
        Controls.Add(web);web.Dock=DockStyle.Fill;web.DefaultBackgroundColor=BackColor;
        Load+=async (s,e)=>{
            ScreenMode(true);
            try{
                var dir=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"OtukenPC","Profile");
                var env=await CoreWebView2Environment.CreateAsync(null,dir);
                await web.EnsureCoreWebView2Async(env);
                var core=web.CoreWebView2;
                core.Settings.AreDefaultContextMenusEnabled=false;
                core.Settings.IsZoomControlEnabled=false;
                core.Settings.IsStatusBarEnabled=false;
                core.Settings.AreBrowserAcceleratorKeysEnabled=false;
                core.Settings.IsWebMessageEnabled=false;
                core.Settings.AreHostObjectsAllowed=false;
                core.NewWindowRequested+=(a,b)=>{b.Handled=true;};
                core.NavigationStarting+=(a,b)=>{if(!b.Uri.StartsWith(home,StringComparison.Ordinal))b.Cancel=true;};
                core.NavigationCompleted+=(a,b)=>{
                    if(!b.IsSuccess && !IsDisposed && b.WebErrorStatus!=CoreWebView2WebErrorStatus.OperationCanceled){
                        if(MessageBox.Show("Oyun yüklenemedi. İnternet bağlantını kontrol edip tekrar dene.","Ötüken",MessageBoxButtons.RetryCancel)==DialogResult.Retry) StartGame();else Close();
                    }
                };
                await core.AddScriptToExecuteOnDocumentCreatedAsync("if(window===top && location.pathname==='/otuken/oyna.html') window.otukenPC133=true;");
                web.KeyDown+=(a,b)=>{if(b.KeyCode==Keys.F11){b.Handled=true;BeginInvoke(new Action(()=>ScreenMode(!full)));}};
                StartGame();
            }catch(Exception err){MessageBox.Show("Microsoft Edge WebView2 Runtime gerekli.\n"+err.Message,"Ötüken");Close();}
        };
    }
    void StartGame(){web.CoreWebView2.Navigate(home+"oyna.html?pc="+DateTime.UtcNow.Ticks);}
}
