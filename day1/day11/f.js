const head=document.getElementById('root');
const ele=document.createElement('h1');
ele.innerText="yes boss";

head.append(ele);

const React={
    createle:function(tag,styles,child){
        const element=document.createElement('tag');
        element.innerText=child;

        for(let key in styles){
            element.style[key]=styles[key];
        }
return element;
    }
}

const head1=React.createle('h1',{style:{background:"red",color:"blue"}},"what is your name");
const head2=React.createle('h1',{style:{background:"red",color:"blue"}},"pyaare mohan");

head.append(head1);
head.append(head2);

