using System;
using System.IO;
using System.Windows.Forms;
using System.Reflection;
using Microsoft.Win32;
class Setup {
    static readonly string[] files={"Otuken.exe","Microsoft.Web.WebView2.Core.dll","Microsoft.Web.WebView2.WinForms.dll","WebView2Loader.dll","LICENSE.txt"};
    static string Dir=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"Programs","OtukenPC");
    static string Installer="Otuken-Kurulum.exe";
    static string Reg=@"Software\Microsoft\Windows\CurrentVersion\Uninstall\OtukenPC";
    static string[] links={Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory),Environment.GetFolderPath(Environment.SpecialFolder.Programs)};
    static void Extract(string dir){
        Directory.CreateDirectory(dir);
        foreach(string n in files) using(var src=Assembly.GetExecutingAssembly().GetManifestResourceStream(n))
        using(var dst=File.Create(Path.Combine(dir,n)))src.CopyTo(dst);
    }
    [STAThread] static int Main(string[] args) {
        try {
            Application.EnableVisualStyles();
            bool remove=args.Length==1 && args[0]=="/remove";
            if(args.Length==1 && args[0]=="/verify"){
                string d=Path.Combine(Path.GetTempPath(),Guid.NewGuid().ToString());
                Extract(d);foreach(var n in files)File.Delete(Path.Combine(d,n));Directory.Delete(d);return 0;
            }
            string exe=Path.Combine(Dir,"Otuken.exe"),setup=Path.Combine(Dir,Installer);
            if(MessageBox.Show(remove?"Ötüken PC kaldırılsın mı? Kişisel kayıtlar korunacak.":"Ötüken PC bu kullanıcı için kurulsun mu?\n\n"+Dir+"\n\nMasaüstü ve Başlat menüsüne kısayol eklenir. Oyun internet bağlantısı ve Microsoft Edge WebView2 gerektirir.\nF11 tam ekran, Alt+F4 çıkış.","Ötüken PC",MessageBoxButtons.YesNo,MessageBoxIcon.Question)!=DialogResult.Yes)return 0;
            if(remove){
                foreach(string n in files)File.Delete(Path.Combine(Dir,n));
                foreach(string d in links)File.Delete(Path.Combine(d,"Ötüken PC.lnk"));
                Registry.CurrentUser.DeleteSubKeyTree(Reg,false);
                if(File.Exists(setup)&&!String.Equals(setup,Application.ExecutablePath,StringComparison.OrdinalIgnoreCase))File.Delete(setup);
                return 0;
            }
            Extract(Dir);
            if(!String.Equals(setup,Application.ExecutablePath,StringComparison.OrdinalIgnoreCase))File.Copy(Application.ExecutablePath,setup,true);
            using(var k=Registry.CurrentUser.CreateSubKey(Reg)){
                k.SetValue("DisplayName","Ötüken PC");k.SetValue("DisplayIcon",exe);
                k.SetValue("UninstallString","\""+setup+"\" /remove");
                k.SetValue("DisplayVersion","1.0.0");
            }
            dynamic shell=Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
            foreach(string d in links){
                dynamic link=shell.CreateShortcut(Path.Combine(d,"Ötüken PC.lnk"));
                link.TargetPath=exe;link.WorkingDirectory=Dir;link.IconLocation=exe+",0";link.Save();
            }
            if(MessageBox.Show("Kurulum tamamlandı. Ötüken açılsın mı?","Ötüken PC",MessageBoxButtons.YesNo)==DialogResult.Yes)System.Diagnostics.Process.Start(exe);
            return 0;
        }catch(Exception e){MessageBox.Show("Ötüken PC'yi kapatıp tekrar dene.\n"+e.Message,"Ötüken PC");return 1;}
    }
}
