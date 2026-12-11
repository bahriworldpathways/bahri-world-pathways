
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(menuButton && nav){
  menuButton.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.textContent=open?'×':'☰';
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
    menuButton.textContent='☰';
  }));
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();

/* Analytics-ready events. Add a Google Tag Manager container to send these to GA4. */
window.dataLayer=window.dataLayer||[];
function trackEvent(eventName,details={}){
  window.dataLayer.push({event:eventName,...details});
}
document.querySelectorAll('[data-track]').forEach(el=>{
  el.addEventListener('click',()=>{
    trackEvent('lead_cta_click',{cta_name:el.dataset.track,cta_destination:el.getAttribute('href')||''});
  });
});
document.querySelectorAll('a[href^="tel:"],a[href^="mailto:"],a[href*="wa.me/"]').forEach(el=>{
  el.addEventListener('click',()=>{
    const href=el.getAttribute('href')||'';
    const action=href.startsWith('tel:')?'phone_click':href.startsWith('mailto:')?'email_click':'whatsapp_click';
    trackEvent(action,{link_url:href});
  });
});

const form=document.getElementById('enquiry-form');
const status=document.getElementById('form-status');
function formDataObject(){
  const d=new FormData(form);
  return {
    name:d.get('name')||'',
    phone:d.get('phone')||'',
    email:d.get('email')||'',
    service:d.get('service')||'',
    destination:d.get('destination')||'',
    study_level:d.get('study_level')||'',
    timeline:d.get('timeline')||'',
    preferred_contact:d.get('preferred_contact')||'WhatsApp',
    message:d.get('message')||''
  };
}
function campaignSource(){
  const params=new URLSearchParams(window.location.search);
  return {
    source:params.get('utm_source')||'direct_or_un tagged',
    medium:params.get('utm_medium')||'',
    campaign:params.get('utm_campaign')||''
  };
}
function buildEnquiryMessage(d){
  const lines=[
    'Hello Bahri World Pathways,',
    '',
    'I would like to make an enquiry.',
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `Email: ${d.email}`,
    `Service: ${d.service}`,
    `Destination: ${d.destination}`,
    `Study level: ${d.study_level}`,
    `Preferred contact: ${d.preferred_contact}`,
    `Timeline: ${d.timeline}`,
    `Message: ${d.message}`,
    `Enquiry source: ${campaignSource().source}`
  ];
  return lines.join('\n');
}
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.reportValidity()) return;
    const d=formDataObject();
    trackEvent('whatsapp_enquiry_opened',{service_type:d.service,destination:d.destination,...campaignSource()});
    const url='https://wa.me/917812800007?text='+encodeURIComponent(buildEnquiryMessage(d));
    window.open(url,'_blank','noopener');
    if(status) status.textContent='WhatsApp is opening with your enquiry details. Please review the message and press Send to contact our team.';
  });
}
const emailButton=document.getElementById('email-submit');
if(emailButton && form){
  emailButton.addEventListener('click',()=>{
    if(!form.reportValidity()) return;
    const d=formDataObject();
    const subject=encodeURIComponent('Website enquiry - Bahri World Pathways');
    const body=encodeURIComponent(buildEnquiryMessage(d));
    trackEvent('email_enquiry_draft_opened',{service_type:d.service,destination:d.destination,...campaignSource()});
    window.location.href=`mailto:Bahriworldpathways@gmail.com?subject=${subject}&body=${body}`;
    if(status) status.textContent='Your email draft is opening. Please review it and press Send in your email app.';
  });
}


// Accessible dropdown navigation: hover on desktop, tap-to-expand on mobile.
document.querySelectorAll('.nav-item.has-dropdown').forEach(item=>{
  const toggle=item.querySelector('.submenu-toggle');
  if(!toggle) return;
  toggle.addEventListener('click',event=>{
    event.preventDefault();
    event.stopPropagation();
    const willOpen=!item.classList.contains('submenu-open');
    item.parentElement.querySelectorAll('.nav-item.submenu-open').forEach(openItem=>{
      if(openItem!==item){
        openItem.classList.remove('submenu-open');
        const otherToggle=openItem.querySelector('.submenu-toggle');
        if(otherToggle) otherToggle.setAttribute('aria-expanded','false');
      }
    });
    item.classList.toggle('submenu-open',willOpen);
    toggle.setAttribute('aria-expanded',String(willOpen));
  });
  item.querySelectorAll('.nav-dropdown a').forEach(link=>{
    link.addEventListener('click',()=>{
      item.classList.remove('submenu-open');
      toggle.setAttribute('aria-expanded','false');
      if(nav) nav.classList.remove('open');
      if(menuButton){menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}
    });
  });
});
document.addEventListener('click',event=>{
  if(!event.target.closest('.nav-item.has-dropdown')){
    document.querySelectorAll('.nav-item.submenu-open').forEach(item=>{
      item.classList.remove('submenu-open');
      const toggle=item.querySelector('.submenu-toggle');
      if(toggle) toggle.setAttribute('aria-expanded','false');
    });
  }
});
