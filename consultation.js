(() => {
const dialog=document.querySelector('#book'),form=document.querySelector('#inquiry'),ready=document.querySelector('#ready'),fields=form.elements;
function openBooking(){ready.hidden=true;form.hidden=false;if(!dialog.open)dialog.showModal();fields.person.focus();}
for(const trigger of document.querySelectorAll('[href="#booking"],[data-book]'))trigger.addEventListener('click',event=>{event.preventDefault();openBooking();});
if(location.hash==='#booking')openBooking();
for(const button of dialog.querySelectorAll('.dismiss'))button.onclick=()=>dialog.close();
for(const field of [fields.person,fields.contact])field.oninput=()=>field.setCustomValidity('');
form.onsubmit=async event=>{
 event.preventDefault();
 const name=fields.person.value.trim(),contact=fields.contact.value.trim();
 if(!name){fields.person.setCustomValidity('Please enter your name.');form.reportValidity();return;}
 const digits=contact.replace(/\D/g,'');
 const phone=/^\+?[\d\s().-]+$/.test(contact)&&digits.length>=10&&digits.length<=15;
 if(!phone&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)){fields.contact.setCustomValidity('Enter an email address or a phone number with area code.');form.reportValidity();return;}
 const submit = form.querySelector('[type="submit"]');
 if (submit.disabled) return;
 const error = document.getElementById('send-error');
 error.hidden = true;
 submit.disabled = true;
 submit.textContent = 'Sending…';
 const payload = {
   access_key: '233493a5-a2bd-40da-b942-e1716f8ec5be',
   subject: 'Introductory call request · ' + form.dataset.service,
   from_name: 'Toronto Neurofitness website',
   name, [phone ? 'phone' : 'email']: contact,
   message: fields.message.value.trim(),
   botcheck: fields.botcheck.checked
 };
 try {
   const response = await fetch('https://api.web3forms.com/submit', {
     method: 'POST',
     headers: {'Content-Type': 'application/json', Accept: 'application/json'},
     body: JSON.stringify(payload),
     signal: AbortSignal.timeout(20000)
   });
   const result = await response.json();
   if (!response.ok || result.success !== true) throw new Error('Submission failed');
   form.reset();
   form.hidden = true;
   ready.hidden = false;
   ready.querySelector('button').focus();
 } catch {
   error.hidden = false;
 } finally {
   submit.disabled = false;
   submit.textContent = 'Send inquiry';
 }
};
})();
