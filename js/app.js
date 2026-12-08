const premiumMessage=document.querySelector('#premium-message');
const messageCount=document.querySelector('#message-count');
premiumMessage.addEventListener('input',()=>{
  messageCount.textContent=`${premiumMessage.value.length} / 300`;
});
function handleInquiry(formId,statusId){
  const form=document.getElementById(formId),status=document.getElementById(statusId);
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const email=form.elements.email.value.trim();
    const message=form.elements.message.value.trim();
    if(!message){status.textContent='Please enter your inquiry message.';return;}
    status.textContent=`Thanks! Your inquiry form is complete for ${email}. (Demo only — no message was sent.)`;
    form.reset();
    if(formId==='premiumForm')messageCount.textContent='0 / 300';
  });
}
handleInquiry('basicForm','basic-status');
handleInquiry('premiumForm','premium-status');
