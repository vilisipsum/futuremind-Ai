import {validLesson, withCookies} from "./membership.mjs";
const escape=(str)=>String(str).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
export function htmlPage(title,body,cookies=[]){
 const document='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>'+escape(title)+' | FutureMinds CodeLabs</title><link rel="stylesheet" href="/codelabs-assets/membership.css"></head><body><header><a class="brand" href="/codelabs">FutureMinds <strong>CodeLabs</strong></a></header><main>'+body+'</main><footer><a href="/privacy">Privacy</a> · <a href="/child-safety">Child safety</a> · <a href="/codelabs">Course library</a></footer></body></html>';
 return new Response(document,{headers:withCookies({"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":"default-src 'none'; style-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'","Referrer-Policy":"no-referrer","X-Robots-Tag":"noindex"},cookies)});
}
export const lessonHint=(value)=>validLesson(value)?value:"";
const nextField=(value)=>'<input type="hidden" name="next" value="'+escape(lessonHint(value))+'">';
/** @param {{step?:boolean,ready?:boolean,next?:string,notice?:string,cookies?:string[]}} options */
export function signupView({step=false,ready=false,next="",notice="",cookies=[]}={}){
 const text=notice?'<p class="notice" role="status">'+escape(notice)+'</p>':"";
 const form=step?'<form method="post" action="/codelabs/signup"><input type="hidden" name="action" value="verify"><label for="otp">Code from your email</label><input id="otp" name="otp" type="text" autocomplete="one-time-code" inputmode="numeric" pattern="[0-9]{6,8}" maxlength="8" required><button>Verify and sign in</button></form><a href="/codelabs/signup">Start over</a>':
 '<form method="post" action="/codelabs/signup"><input type="hidden" name="action" value="request">'+nextField(next)+'<fieldset '+(ready?"":"disabled")+'><label for="email">Adult or parent email</label><input id="email" name="email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com" required><label class="check"><input type="checkbox" name="adult" value="yes" required><span>I’m 18 or older. If this is for a child, I’m their parent or guardian.</span></label><button>Send me an email code</button></fieldset></form>';
 return htmlPage(step?"Verify your email":"Create a CodeLabs account",'<p class="eyebrow">PARENT &amp; ADULT ACCOUNTS</p><h1>'+(step?"Check your email":"Create an account or sign in")+'</h1><p>'+(step?"Enter the one-time code sent to your email. It expires shortly.":"Use your own email. We don’t ask for a child’s name, email, or birthday.")+'</p>'+(ready||step?"":'<p class="notice">Signup isn’t open yet. You can still try CodeLabs.</p>')+text+form+'<p class="fine">No password and no payment on this screen.</p><a href="/codelabs#lesson-1">Try the free lesson</a>',cookies);
}
/** @param {{active?:boolean,signedIn?:boolean,canPay?:boolean,amount?:number,notice?:string,next?:string,preview?:boolean,cookies?:string[]}} options */
export function upgradeView({active=false,signedIn=false,canPay=false,amount=0,notice="",next="",preview=false,cookies=[]}={}){
 const amountText=canPay?new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:amount%100===0?0:2}).format(amount/100):"";
 const nextValue=lessonHint(next), signup="/codelabs/signup"+(nextValue?"?next="+nextValue:"");
 const body=active?'<p>Your account has full CodeLabs access.</p><a class="action" href="/codelabs'+(nextValue?"#"+nextValue:"")+'">Continue learning</a>':
 (canPay?'<p class="price">'+amountText+' <span>one-time payment</span></p>':'<p class="notice">Payments aren’t open yet. No charge can be made here.</p>')+
 (signedIn?(canPay?'<form method="post" action="/api/codelabs/checkout"><button>Continue to Razorpay</button></form>':''):'<a class="action" href="'+signup+'">Create an adult account or sign in</a>');
 return htmlPage("CodeLabs access",'<p class="eyebrow">FULL CODELABS ACCESS</p><h1>'+(active?"You're unlocked":"Unlock all five courses")+'</h1><p>Make pixel art, build a rover game, design a page, practise JavaScript and automate everyday tasks. Start with the free first lesson.</p>'+
 (preview?'<p class="notice">This is a preview. Do not use real payment details.</p>':'')+
 (notice?'<p class="notice" role="status">'+escape(notice)+'</p>':'')+body+'<p><a href="/codelabs#lesson-1">Start with the free lesson</a></p>'+
 (signedIn?'<form method="post" action="/codelabs/signup"><input type="hidden" name="action" value="out"><button class="subtle">Sign out</button></form>':''),cookies);
}

/** @param {string} url @param {boolean} preview @param {string[]} cookies */
export function checkoutLinkView(url,preview,cookies){
 return htmlPage("Continue to checkout",'<p class="eyebrow">SECURE CHECKOUT</p><h1>Continue to Razorpay</h1><p>'+(preview?"This is a test checkout. Don’t use real payment details.":"Razorpay handles the payment. CodeLabs unlocks after the payment is verified.")+'</p><a class="action" href="'+escape(url)+'" rel="noreferrer">Open Razorpay checkout</a><p><a href="/codelabs/upgrade">Back to CodeLabs access</a></p>',cookies);
}
