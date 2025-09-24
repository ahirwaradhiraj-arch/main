const head=document.createElement('h1');
head.innerText="coder army";
head.style.background="blue";

const root=document.getElementById('root');
root.append(head);


// way to create element
const head2={
    fun:function(tag,styles,child){
        const ele=document.createElement(tag);
        for(let key in styles){
            ele.style[key]=styles[key]
        }
        ele.innerText=child;
        return ele;
    }
}


const head11=head2.fun('h1',{background:"black",color:"red",font:"1200"},"hello bhai kese ho");
root.append(head11);