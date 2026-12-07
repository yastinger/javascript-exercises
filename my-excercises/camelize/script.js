function camelize(words) {
    let wordList = words.split("-");
    camelizedWord = wordList.map((word) => word !== wordList[0] 
    ? word[0].toUpperCase().concat(word.slice(1))  
    : word).join("");
    return camelizedWord;
}

alert(camelize("my-bruh"));