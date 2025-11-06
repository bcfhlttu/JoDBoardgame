class s{state={currentLanguage:"ko"};listeners=[];subscribe(t){return this.listeners.push(t),()=>{this.listeners=this.listeners.filter(e=>e!==t)}}notify(){this.listeners.forEach(t=>t())}getState(){return{...this.state}}setLanguage(t){this.state.currentLanguage=t,this.notify()}}const a=new s;export{a as l};
//# sourceMappingURL=languageStore-D0cLQ28t.js.map
