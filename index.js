import "./styles.css";
import {cardDataList} from "./cardData.js"
function Card(item){
  const div = document.createElement("div");
  div.classList.add("card");
  const img=document.createElement("img");
  img.src=item.imgURL;
  div.appendChild(img);
  const h2=document.createElement("h2");
  h2.textContent=item.header;
  div.appendChild(h2);
  const hr=document.createElement("hr");
  div.appendChild(hr);
  const div2=document.createElement("div");
  div2.classList.add("card-content");
  div.appendChild(div2);
  const p=document.createElement("p");
  p.textContent=item.paragraph;
  div2.appendChild(p);
  const a=document.createElement("a");
  a.href=item.navigationURL;
  a.textContent="Devamı...";
  div2.appendChild(a);
  return div;
}
const container=document.querySelector(".container");
cardDataList.forEach(item=>{
  const component=Card(item);
  container.appendChild(component);
})
