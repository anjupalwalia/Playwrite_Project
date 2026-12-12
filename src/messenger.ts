import { followButtons } from './social';
export function setupMessenger() {
 const root = document.querySelector<HTMLElement>('#messenger-widget')!;
 root.innerHTML = `<section id="messenger-panel" class="messenger-panel" aria-label="LearnHub support" hidden><h2>LearnHub support</h2><p>Hi! Have a question about our courses or automation tutorials? Send Anju a message on Messenger.</p><a class="messenger-open" href="https://m.me/61588820474789" target="_blank" rel="noopener noreferrer">Open Messenger</a><h3>Follow Duniya Anju Ki</h3><p>Join our learning community for tutorials and automation tips.</p>${followButtons()}<p class="messenger-note">Messenger opens in a new tab. Replies are handled on Facebook.</p></section><button type="button" class="messenger-toggle" aria-label="Chat with Anju on Messenger" aria-expanded="false" aria-controls="messenger-panel"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.5 2 2 6 2 11c0 2.9 1.4 5.4 3.7 7.1V22l3.5-2a11 11 0 0 0 2.8.4c5.5 0 10-4 10-9.2S17.5 2 12 2z"/><path fill="#0866ff" d="m5.5 14 5-5.3 3 2.8 5-2.8-5 5.4-3-2.8z"/></svg></button>`;
 const button=root.querySelector<HTMLButtonElement>('button')!;
 const panel=root.querySelector<HTMLElement>('section')!;
 function setOpen(open:boolean){panel.hidden=!open;button.setAttribute('aria-expanded',String(open));}
 button.addEventListener('click',()=>setOpen(panel.hidden));
 root.addEventListener('keydown',event=>{if(event.key==='Escape'){setOpen(false);button.focus();}});
}
