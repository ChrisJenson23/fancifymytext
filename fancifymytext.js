// Bigger! button: make the text area's font size 24pt
function makeBigger() {
	document.getElementById("text").style.fontSize = "24pt";
}

// Radio buttons: FancyShmancy = bold, blue, underlined; BoringBetty = back to normal
function fancify() {
	var textArea = document.getElementById("text");

	if (document.getElementById("fancyShmancy").checked) {
		textArea.style.fontWeight = "bold";
		textArea.style.color = "blue";
		textArea.style.textDecoration = "underline";
	} else {
		textArea.style.fontWeight = "normal";
		textArea.style.color = "black";
		textArea.style.textDecoration = "none";
	}
}

// Moo button: uppercase the text and add "-Moo" to the last word of each sentence
function mooify() {
	var textArea = document.getElementById("text");
	var text = textArea.value.toUpperCase();

	// A sentence ends with a period, so split on "."
	var sentences = text.split(".");

	// Every piece except the last one was followed by a period.
	// (The last piece is whatever comes after the final period, if anything.)
	for (var i = 0; i < sentences.length - 1; i++) {
		if (sentences[i].trim() !== "") {
			sentences[i] = sentences[i].trimEnd() + "-Moo";
		}
	}

	textArea.value = sentences.join(".");
}
