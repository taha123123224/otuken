using System;
using System.Drawing;
using System.IO;
using System.Windows.Forms;
using System.Reflection;
using System.ComponentModel;
using System.Diagnostics;
using Microsoft.Win32;
[assembly:AssemblyTitle("Ötüken PC Kurulum Sihirbazı")]
[assembly:AssemblyVersion("1.1.0.0")]
class Setup : Form {
    static readonly string[] files={"Otuken.exe","Microsoft.Web.WebView2.Core.dll","Microsoft.Web.WebView2.WinForms.dll","WebView2Loader.dll","LICENSE.txt"};
    static readonly string dir=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"Programs","OtukenPC");
    static readonly string installer=Path.Combine(dir,"Otuken-Kurulum.exe"),exe=Path.Combine(dir,"Otuken.exe");
    const string reg=@"Software\Microsoft\Windows\CurrentVersion\Uninstall\OtukenPC";
    static readonly string[] links={Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory),Environment.GetFolderPath(Environment.SpecialFolder.Programs)};
    static readonly Color gold=Color.FromArgb(247,209,139),paper=Color.FromArgb(242,228,201);
    Label head,desc,stage,status;
    TextBox path;
    CheckBox desk,start,launch;
    Button next,back,cancel;
    ProgressBar progress;
    int page;
    bool busy,remove,upgrade;
    T Put<T>(T c,int x,int y,int w,int h) where T:Control {
        c.SetBounds(x,y,w,h);c.ForeColor=paper;Controls.Add(c);return c;
    }
    Label Line(int x,int y,int w,int h,float size,bool bold){
        return Put(new Label{Font=new Font("Segoe UI",size,bold?FontStyle.Bold:FontStyle.Regular),BackColor=Color.Transparent,TextAlign=ContentAlignment.MiddleLeft},x,y,w,h);
    }
    Button ActionButton(string name,int x,int w,bool hot){
        var b=Put(new Button{Text=name,FlatStyle=FlatStyle.Flat,BackColor=hot?Color.FromArgb(126,57,26):Color.FromArgb(49,36,26),Cursor=Cursors.Hand},x,399,w,40);
        b.FlatAppearance.BorderColor=hot?gold:Color.FromArgb(128,94,57);return b;
    }
    CheckBox Option(string title,int y){return Put(new CheckBox{Text=title,Checked=true,BackColor=Color.Transparent},36,y,590,30);}
    Setup(bool uninstall){
        remove=uninstall;upgrade=File.Exists(exe);
        Text="Ötüken PC   •   "+(remove?"Kaldırma":"Kurulum")+" Sihirbazı";
        Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        Font=new Font("Segoe UI",10);BackColor=Color.FromArgb(26,19,14);
        AutoScaleMode=AutoScaleMode.None;ClientSize=new Size(664,462);
        FormBorderStyle=FormBorderStyle.FixedDialog;StartPosition=FormStartPosition.CenterScreen;MaximizeBox=false;
        var banner=Put(new Panel{BackColor=Color.FromArgb(51,34,21)},0,0,664,99);
        using(var res=Assembly.GetExecutingAssembly().GetManifestResourceStream("ikon.png"))
        using(var img=Image.FromStream(res))banner.Controls.Add(new PictureBox{Left=28,Top=13,Width=72,Height=72,Image=new Bitmap(img),SizeMode=PictureBoxSizeMode.Zoom});
        var logo=Line(116,18,480,42,21,true);logo.Text="Ö T Ü K E N";logo.ForeColor=gold;logo.Parent=banner;
        stage=Line(118,60,518,24,10,false);stage.Parent=banner;
        Put(new Panel{BackColor=Color.FromArgb(172,125,65)},0,99,664,1);
        Put(new Panel{BackColor=Color.FromArgb(85,62,41)},32,379,600,1);
        head=Line(31,114,608,47,16,true);head.ForeColor=gold;
        desc=Line(33,163,596,66,10.5f,false);
        path=Put(new TextBox{ReadOnly=true,BorderStyle=BorderStyle.FixedSingle,BackColor=Color.FromArgb(43,32,23)},36,234,588,32);
        path.Text=dir;
        desk=Option("Masaüstüne kısayol ekle",275);start=Option("Başlat menüsüne ekle",310);launch=Option("Ötüken’i şimdi başlat",282);
        progress=Put(new ProgressBar{Maximum=100},36,251,588,22);
        status=Line(33,277,594,83,10,false);status.ForeColor=gold;
        cancel=ActionButton("İptal",34,106,false);back=ActionButton("Geri",348,112,false);next=ActionButton("Devam",472,158,true);
        cancel.Click+=(o,e)=>Close();back.Click+=(o,e)=>ShowPage(0);
        next.Click+=(o,e)=>{
            if(busy)return;
            if(page==3){
                if(!remove&&launch.Checked)try{Process.Start(exe);}catch(Exception err){MessageBox.Show(err.Message,Text);}
                Close();return;
            }
            if(page==0&&!remove){ShowPage(1);return;}
            Install();
        };
        FormClosing+=(o,e)=>{if(busy)e.Cancel=true;};
        AcceptButton=next;CancelButton=cancel;ShowPage(0);
    }
    void ShowPage(int p){
        page=p;busy=p==2;
        stage.Text=remove?"Windows  •  Kaldırma":new[]{"01    Karşılama","02    Kurulum seçenekleri","03    Yükleme","04    Tamamlandı","Kurulum duraklatıldı"}[p];
        back.Visible=p==1;cancel.Visible=p!=3;cancel.Enabled=!busy;next.Enabled=!busy;
        progress.Visible=busy;path.Visible=p==1;desk.Visible=start.Visible=p==1;launch.Visible=p==3&&!remove;
        status.Visible=p==0||busy||p==4;status.Text="";
        if(p==0){
            head.Text=remove?"Ötüken PC kaldırılsın mı?":upgrade?"Ötüken PC’yi güncelle":"Ötüken PC’ye hoş geldin";
            desc.Text=remove?"Uygulama ve kısayollar kaldırılır. Oyuncu profilin korunur.":"Ötüken’i bilgisayarına kur ve tam ekranda oyna. Her açılışta oyunun güncel sürümü internet üzerinden yüklenir.";
            status.Text=remove?dir:"Windows 10 / 11  •  64 bit  •  Microsoft Edge WebView2\nHesabındaki karakterlere erişmek için aynı hesapla giriş yap.";
            next.Text=remove?"Kaldır":"İleri   ›";
        }else if(p==1){
            head.Text="Kurulum seçenekleri";desc.Text="Yalnızca bu Windows kullanıcısı için kurulacak.\nKurulum klasörü";next.Text=upgrade?"Güncelle":"Kur";
        }else if(p==2){
            head.Text=remove?"Ötüken kaldırılıyor":"Ötüken kuruluyor";desc.Text="Dosyalar ve Windows kısayolları hazırlanıyor.";progress.Value=0;next.Text="Bekle";
        }else if(p==3){
            head.Text=remove?"Ötüken PC kaldırıldı":"Kurulum tamamlandı";
            desc.Text=remove?"Kullanıcı verilerin bu bilgisayarda saklandı.":"Ötüken PC hazır. F11 ile tam ekran ve pencere arasında geçiş yapabilir, Alt + F4 ile oyunu kapatabilirsin.";
            next.Text="Bitir";
        }else{
            head.Text="İşlem tamamlanamadı";desc.Text="Açık Ötüken pencerelerini kapatıp yeniden dene.";next.Text="Tekrar dene";
        }
    }
    static void Extract(string folder,Action<int,string> report){
        Directory.CreateDirectory(folder);
        int i=0;
        foreach(string n in files){
            using(var src=Assembly.GetExecutingAssembly().GetManifestResourceStream(n))
            using(var dst=new FileStream(Path.Combine(folder,n),FileMode.Create,FileAccess.Write,FileShare.None))src.CopyTo(dst);
            report(++i*12,n);
        }
    }
    void Install(){
        bool[] opts={desk.Checked,start.Checked};ShowPage(2);
        var w=new BackgroundWorker{WorkerReportsProgress=true};
        w.ProgressChanged+=(sender,args)=>{progress.Value=args.ProgressPercentage;status.Text=args.ProgressPercentage+"%   ·   "+args.UserState;};
        w.DoWork+=(sender,args)=>{
            if(remove){
                foreach(var n in files)File.Delete(Path.Combine(dir,n));
                foreach(var d in links)File.Delete(Path.Combine(d,"Ötüken PC.lnk"));
                Registry.CurrentUser.DeleteSubKeyTree(reg,false);
                w.ReportProgress(100,"Uygulama kaldırıldı");return;
            }
            Extract(dir,(n,s)=>w.ReportProgress(n,s));
            if(!String.Equals(installer,Application.ExecutablePath,StringComparison.OrdinalIgnoreCase))File.Copy(Application.ExecutablePath,installer,true);
            w.ReportProgress(75,"Windows uygulama listesi");
            using(var k=Registry.CurrentUser.CreateSubKey(reg)){
                k.SetValue("DisplayName","Ötüken PC");k.SetValue("DisplayIcon",exe);
                k.SetValue("UninstallString","\""+installer+"\" /remove");k.SetValue("DisplayVersion","1.1.0");
            }
            dynamic shell=Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
            for(int i=0;i<2;i++){
                var file=Path.Combine(links[i],"Ötüken PC.lnk");
                if(!opts[i]){if(upgrade)File.Delete(file);continue;}
                dynamic l=shell.CreateShortcut(file);l.TargetPath=exe;l.WorkingDirectory=dir;l.IconLocation=exe+",0";l.Save();
            }
            w.ReportProgress(100,"Kısayollar hazır");
        };
        w.RunWorkerCompleted+=(sender,args)=>{
            if(args.Error!=null){ShowPage(4);status.Text=args.Error.Message;return;}
            progress.Value=100;
            var t=new Timer{Interval=500};t.Tick+=(o,e)=>{t.Dispose();ShowPage(3);};t.Start();
        };
        w.RunWorkerAsync();
    }
    [STAThread] static int Main(string[] args){
        Application.EnableVisualStyles();
        if(args.Length==1&&args[0]=="/verify"){
            string d=Path.Combine(Path.GetTempPath(),Guid.NewGuid().ToString());
            Extract(d,(n,s)=>{});
            foreach(var n in files)File.Delete(Path.Combine(d,n));Directory.Delete(d);
            using(var f=new Setup(false)){
                f.next.PerformClick();
                for(int i=0;i<=4;i++){f.ShowPage(i);if(f.head.Text.Length==0||f.next.Text.Length==0)return 1;}
            }
            return 0;
        }
        Application.Run(new Setup(args.Length==1&&args[0]=="/remove"));return 0;
    }
}
