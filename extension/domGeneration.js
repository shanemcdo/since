function newEl(tag, parent = null, innerText = null) {
	const el = document.createElement(tag);
	if(parent) {
		parent.appendChild(el);
	}
	if(innerText !== null) {
		el.innerText = innerText;
	}
	return el;
}

// Finds the list of `folderName` in `bookmarkList`
// @param {string} folderName the name of the folder being searched for
// @param bookmarkList the ul element that contains li elements and detail elements
//        li elements denote a bookmark
//        detail elements a folder
//          the innerText of the summary is the name of the folder
//          the contents of the ul with the detail tag is the items in the folder
function getList(folderName, bookmarkList) {
	for(const child of bookmarkList.childNodes) {
		if(child.nodeName !== 'DETAILS') continue;
		// child is details with first child being summary tag
		// second child of child is the ul tag
		if(child.childNodes[0].innerHTML === folderName) {
			return child.childNodes[1];
		}
	}
	const details = newEl('details', bookmarkList);
	const summary = newEl('summary', details);
	summary.innerText = folderName;
	const ul = newEl('ul', details);
	return ul;
}

