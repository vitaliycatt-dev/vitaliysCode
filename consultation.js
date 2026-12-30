(() => {
async function deliver(payload) {
   const response = await fetch('https://api.web3forms.com/submit', {
     method: 'POST',
     headers: {'Content-Type': 'application/json', Accept: 'application/json'},
     body: JSON.stringify({access_key: '1cfe6e53-b1e5-4b00-b33d-777efff58fd7', ...payload}),
     signal: AbortSignal.timeout(20000)
   });
   const result = await response.json();
   if (!response.ok || result.success !== true) throw new Error('Submission failed');
}

const news = document.getElementById('news-form');
if (news) {
 const submit = news.querySelector('button');
 const status = document.getElementById('news-status');
 submit.disabled = false;
 news.onsubmit = async event => {
   event.preventDefault();
   if (submit.disabled || news.elements.botcheck.checked || !news.reportValidity()) return;
   submit.disabled = true;
   status.textContent = 'Sending your request…';
   const coaching = news.elements.coaching.checked;
   try {
     await deliver({
       subject: coaching ? 'Parent guide signup + coaching request' : 'Parent guide signup',
       from_name: 'Toronto Neurofitness website',
       email: news.elements.email.value.trim(),
       message: 'Please email me when Toronto Neurofitness publishes a new parent guide.',
       coaching: coaching ? 'Yes, email me about in-home coaching.' : 'No coaching contact requested.',
       source: 'https://neurofitnesscoaching.ca/blog#newsletter',
       requested_at: new Date().toISOString(),
       botcheck: false
     });
     news.reset();
     news.hidden = true;
     status.textContent = 'Thanks! Your request is in. Please reply to the confirmation email to join the list.';
   } catch {
     status.textContent = 'We couldn’t confirm your request. Please try again or email Vitaliy using the link below.';
     submit.disabled = false;
   }
 };
 return;
}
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
   subject: 'Introductory call request · ' + form.dataset.service,
   from_name: 'Toronto Neurofitness website',
   name, [phone ? 'phone' : 'email']: contact,
   message: fields.message.value.trim(),
   botcheck: fields.botcheck.checked
 };
 try {
   await deliver(payload);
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
