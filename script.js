
const section=document.querySelectorAll('#section');


let c=0;
section.forEach(element => {
    
    c=c+Number(element.children[0].textContent);
});

const total=document.querySelector('#total');

total.textContent="resumer:"+c;