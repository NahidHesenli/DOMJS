const container=document.getElementById("container")
const elementsbox=document.createElement("div")
elementsbox.className="elementsbox"
container.append(elementsbox)
const logo=document.createElement("div")
const logotext=document.createElement("h1")
const logoimg=document.createElement("img")
logotext.className="logotext"
logotext.textContent = "Furniro"
logoimg.className="logoimg"
logoimg.src="./images/Meubel House_Logos-05.svg"
logo.append(logotext,logoimg)
logo.className="logo"
elementsbox.append(logo)
const links=document.createElement("nav")
links.className="links"
const hlink=document.createElement("a")
const slink=document.createElement("a")
const alink=document.createElement("a")
const clink=document.createElement("a")
hlink.className="link"
slink.className="link"
alink.className="link"
clink.className="link"
hlink.textContent="Home"
slink.textContent="Shop"
alink.textContent="About"
clink.textContent="Contact"
hlink.href="#"
slink.href="#"
alink.href="#"
clink.href="#"
links.append(hlink,slink,alink,clink)
elementsbox.append(links)
const imgelements=document.createElement("div")
imgelements.className="imgelements"
const el1=document.createElement("img")
const el2=document.createElement("img")
const el3=document.createElement("img")
const el4=document.createElement("img")
el1.src="./images/Vector (9).svg"
el2.src="./images/akar-icons_search.svg"
el3.src="./images/akar-icons_heart.svg"
el4.src="./images/ant-design_shopping-cart-outlined.svg"
el1.className="el"
el2.className="el"
el3.className="el"
el4.className="el"
imgelements.append(el1,el2,el3,el4)
elementsbox.append(imgelements)
