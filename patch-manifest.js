const fs=require('fs'),p='android/app/src/main/AndroidManifest.xml';let m=fs.readFileSync(p,'utf8');
['POST_NOTIFICATIONS','SCHEDULE_EXACT_ALARM','USE_EXACT_ALARM','RECEIVE_BOOT_COMPLETED','VIBRATE','WAKE_LOCK'].forEach(x=>{
 if(!m.includes('android.permission.'+x+'"'))m=m.replace('<application','<uses-permission android:name="android.permission.'+x+'" />\n    <application')});
fs.writeFileSync(p,m);console.log('manifest patched');
