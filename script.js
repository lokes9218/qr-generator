
const input=document.getElementById("qrText");
const sizeSelect=document.getElementById("qrSize");
const btn=document.getElementById("generateBtn");
const img=document.getElementById("qrImage");
const placeholder=document.getElementById("qrPlaceholder");
const statusEl=document.getElementById("status");
function setStatus(msg,isError){
  statusEl.textContent=msg||"";
  statusEl.className=isError?"status error":"status";
}
function generateQR(){
  const value=input.value.trim();
  if(!value){
    setStatus("Enter some text or a URL first.",true);
    img.style.display="none";
    placeholder.style.display="block";
    return;
  }
  const size=sizeSelect.value+"x"+sizeSelect.value;
  const encoded=encodeURIComponent(value);
  const url="https://api.qrserver.com/v1/create-qr-code/?size="+size+"&data="+encoded;
  btn.disabled=true;
  setStatus("Generating QR code...");
  img.style.display="none";
  placeholder.style.display="block";
  const temp=new Image();
  temp.onload=function(){
    img.src=url;
    img.style.display="block";
    placeholder.style.display="none";
    setStatus("QR code generated.");
    btn.disabled=false;
  };
  temp.onerror=function(){
    setStatus("Failed to load QR code. Check your internet connection.",true);
    btn.disabled=false;
  };
  temp.src=url;
}
btn.addEventListener("click",generateQR);
input.addEventListener("keydown",e=>{if(e.key==="Enter")generateQR();});
