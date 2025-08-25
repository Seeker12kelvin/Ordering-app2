import { menuArray } from "./data.js" 

const addList = document.getElementById('carist')
const doneBtn = document.getElementById('completBtn')
const divform = document.querySelector('.form')
const form = document.querySelector('form')
const totalPrice = document.getElementById('price')
doneBtn.style.opacity = '0'
const newArray = []
const arrayId = []
let number = 0

doneBtn.addEventListener('click', function(){
  addList.style.display = 'none'
  divform.style.display = 'flex'
  this.style.display = 'none'
})

form.addEventListener('submit', e => {
  e.preventDefault()

  const formData = new FormData(form)
  console.log(formData)

  document.querySelector('.shop').innerHTML = `<p class="end" style="display: flex;">Thanks, ${formData.get('Name')}! Your order is on its way!</p>`
  divform.style.display = 'none'
  this.style.display = 'none'
})

document.addEventListener('click', e => {
  if(e.target.dataset.second){
    setUp(e.target.dataset.second)
    doneBtn.style.opacity = '1'
  }

  if (e.target.classList.contains('remove')) {
    const li = e.target.closest('li');
    const liId = li.id;

    li.remove();

    const index = arrayId.findIndex(item => item.name === liId);
    if (index !== -1) {
      newArray.splice(index, 1);
      arrayId.splice(index, 1);
    }

    const sum = newArray.reduce((a, b) => a + b.price, 0);
    totalPrice.textContent = `$${sum}`;
    if(sum === 0){
      doneBtn.style.opacity = '0'
    }
  }
})

function setUp(id){

  const uniList = 'list' + number++

  const targetid = menuArray.filter(data => data.id == id)[0]
  
  newArray.push(targetid)

  arrayId.push({name: uniList})

  const li = `<li id="${uniList}">
                <span>${targetid.name}
                  <button class="remove">remove</button>
                </span>
                <span>$${targetid.price}</span>
              </li>`
              
  addList.insertAdjacentHTML('beforeend', li)

  const sum = newArray.reduce((a,b) => a + b.price, 0)
  totalPrice.textContent = `$${sum}`
}

function render() {
  let yes = ``
  menuArray.forEach(data => {
    yes += `<div class="block">
              <div class="first">
                <img id="${data.id}" class="food-img" src="${data.image}">
                <div>
                  <h2>${data.name}</h2>
                  <p><span>${data.ingredients}</span></p>
                  <p>$${data.price}</p>
                </div>
              </div>
              <button class="second" data-second="${data.id}">
                +
              </button>
            </div>`
  })
  
  document.getElementById('order').innerHTML = yes
}

render()