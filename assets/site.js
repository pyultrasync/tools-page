/* Copy buttons for the setup prompts. The page works without this file. */
(function(){
  var buttons=document.querySelectorAll('.copy');
  Array.prototype.forEach.call(buttons,function(b){
    var p=document.getElementById(b.getAttribute('data-copy')),label=b.textContent;
    if(!p)return;
    b.hidden=false;
    function done(){b.textContent='Copied';setTimeout(function(){b.textContent=label},2500)}
    function pick(){var r=document.createRange();r.selectNodeContents(p);var s=getSelection();s.removeAllRanges();s.addRange(r);try{if(document.execCommand('copy'))done()}catch(e){}}
    b.onclick=function(){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(p.textContent).then(done,pick);else pick()};
  });
})();
