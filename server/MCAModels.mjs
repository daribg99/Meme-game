function Meme(id,image,used=0){
    this.id=id;
    this.image=image;
    this.used=used;
}

function Caption(id,text){
    this.id=id;
    this.text=text;
}

function Association(idMeme,idCaption){
    this.idMeme=idMeme;
    this.idCaption=idCaption;
}

export {Meme,Caption,Association};