document.querySelectorAll("input").forEach(function(e){var t=e.getAttribute("name"),l=t.charAt(0).toUpperCase()+t.slice(1),a=document.createElement("label");a.classList.add("field-label"),a.setAttribute("for",e.id),a.textContent=l,e.placeholder=l,e.parentNode.appendChild(a)});
//# sourceMappingURL=index.8e660907.js.map
