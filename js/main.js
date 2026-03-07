/*
    Selected tab section
*/ 

const all = document.getElementById('all');
const openbtn = document.getElementById('open');
const closed = document.getElementById('closed');


document.getElementById('tabSection').addEventListener('click',(event) => {
    if(event.target.classList.contains('btn')){
        const currentItem = event.target;
        all.classList.remove('btn-primary')
        openbtn.classList.remove('btn-primary')
        closed.classList.remove('btn-primary')

        if(currentItem == all){
            all.classList.add('btn-primary')
        }else if(currentItem == openbtn){
            all.classList.remove('btn-primary')
            openbtn.classList.add('btn-primary')
        }else if(currentItem == closed){
            all.classList.remove('btn-primary')
            openbtn.classList.remove('btn-primary')
            closed.classList.add('btn-primary')
        }

    }
})