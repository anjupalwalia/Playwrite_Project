import {seleniumNav,seleniumLesson} from './selenium';
import {setupMessenger} from "./messenger";
import {socialNav,tutorials,followButtons} from './social';
import {courseNav} from './courseNav';
import {advancedLesson} from './playwrightAdvanced';
import './style.css';
import {courses} from './courses';
import {intro} from './playwrightIntro';
import {generating} from './playwrightGenerating';
import {writing} from './playwrightWriting';
const app=document.querySelector<HTMLElement>('#app')!;
const auth=document.querySelector<HTMLAnchorElement>('#auth')!;
const read=<T>(key:string,fallback:T):T=>JSON.parse(localStorage.getItem(key)??JSON.stringify(fallback));
const save=(key:string,value:unknown)=>localStorage.setItem(key,JSON.stringify(value));
const user=()=>sessionStorage.getItem('student');
const key=()=>`progress:${user()}`;
const progress=()=>read<Record<string,number>>(key(),{});
const go=(route:string)=>{location.hash=route;render();};
function cards(items:typeof courses){return `<div class="grid">${items.map(c=>`<article><div class="tag">${c.tag}</div><h2>${c.title}</h2><p>${c.description}</p><a class="button" href="#course/${c.id}">View ${c.title}</a></article>`).join('')}</div>`;}
function render(){const route=location.hash.slice(1)||'home';auth.textContent=user()?'Logout':'Login';auth.href=user()?'#logout':'#login';
if(route==='video-tutorials'||route==='course/pw/video-tutorials'){app.innerHTML=tutorials();return;}
if(route==='logout'){sessionStorage.removeItem('student');go('home');return;}
if(route==='home'){app.innerHTML=`<section class="hero"><small>BUILD YOUR CAREER</small><h1>Learn. Practise. Succeed.</h1><p>Master modern software testing with practical courses.</p><a class="button" href="#courses">Explore courses</a></section><h2>Popular courses</h2>${cards(courses)}`;return;}
if(route==='courses'){app.innerHTML=`<h1>Course catalogue</h1><label for="search">Search courses</label><input id="search" placeholder="Search courses"><div id="results">${cards(courses)}</div>`;document.querySelector<HTMLInputElement>('#search')!.oninput=e=>{const q=(e.target as HTMLInputElement).value.toLowerCase();const matches=courses.filter(c=>c.title.toLowerCase().includes(q));document.querySelector('#results')!.innerHTML=matches.length?cards(matches):'<p>No courses found</p>';};return;}
if(route==='login'||route==='register'){const register=route==='register';app.innerHTML=`<section class="panel"><h1>${register?'Register':'Login'}</h1><form><label for="email">Email</label><input id="email" type="email" required><label for="password">Password</label><input id="password" type="password" minlength="6" required><button>${register?'Create account':'Sign in'}</button><p role="alert"></p></form><a href="#${register?'login':'register'}">${register?'Already registered? Login':'Create an account'}</a></section>`;document.querySelector('form')!.onsubmit=e=>{e.preventDefault();const email=document.querySelector<HTMLInputElement>('#email')!.value.trim().toLowerCase();const password=document.querySelector<HTMLInputElement>('#password')!.value;const accounts=read<Record<string,string>>('accounts',{'student@example.com':'Demo123'});const alert=document.querySelector('[role=alert]')!;if(register){if(Object.hasOwn(accounts,email)){alert.textContent='Account already exists';return;}accounts[email]=password;save('accounts',accounts);}else if(!Object.hasOwn(accounts,email)||accounts[email]!==password){alert.textContent='Invalid email or password';return;}sessionStorage.setItem('student',email);go('dashboard');};return;}
if(route==='dashboard'){if(!user()){go('login');return;}const p=progress();app.innerHTML=`<h1>Student dashboard</h1><p>My enrolled courses</p>${Object.keys(p).length?courses.filter(c=>Object.hasOwn(p,c.id)).map(c=>`<article><h2>${c.title}</h2><progress max="100" value="${p[c.id]}"></progress><p>${p[c.id]}% complete</p><a href="#course/${c.id}">Continue ${c.title}</a></article>`).join(''):'<p>No enrolled courses</p>'}<a href="#courses">Browse courses</a>`;return;}
const selenium=seleniumLesson(route); if(selenium){app.innerHTML=selenium;return;}
const advanced=advancedLesson(route); if(advanced){app.innerHTML=advanced;return;}
if(route==='course/pw/generating-tests'){app.innerHTML=generating();return;}
if(route==='course/pw/writing-tests'){app.innerHTML=writing();return;}
if(route==='course/pw/intro'){app.innerHTML=intro();return;}
const c=courses.find(c=>route===`course/${c.id}`);if(c){const enrolled=!!user()&&Object.hasOwn(progress(),c.id);app.innerHTML=`<h1>${c.title}</h1><p>${c.description}</p>${c.id==='pw'?courseNav('',false):c.id==='sel'?seleniumNav():''}${enrolled?`<article><h2>Lesson 1</h2><p>${c.lesson}</p><h2>Quiz</h2><form><fieldset><legend>Is automated testing useful for regression?</legend><label><input type="radio" name="answer" value="yes" required> Yes</label><label><input type="radio" name="answer" value="no"> No</label></fieldset><button>Submit quiz</button><p role="status"></p></form></article>`:'<button id="enroll">Enroll now</button>'}`;if(enrolled){document.querySelector('form')!.onsubmit=e=>{e.preventDefault();const answer=new FormData(e.target as HTMLFormElement).get('answer');if(answer==='yes'){save(key(),{...progress(),[c.id]:100});document.querySelector('[role=status]')!.textContent='Quiz passed! Course completed.';}else document.querySelector('[role=status]')!.textContent='Try again';};}else document.querySelector<HTMLButtonElement>('#enroll')!.onclick=()=>{if(!user()){go('login');return;}save(key(),{...progress(),[c.id]:0});render();};return;}app.textContent='Page not found';}
document.querySelector('#footer-social')!.innerHTML=followButtons();
window.addEventListener('hashchange',render);render();

setupMessenger();
