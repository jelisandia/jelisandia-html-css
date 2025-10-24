console.log("script is running");
let previewContainer = document.querySelector('.slike-preview');
let previewBox = previewContainer.querySelectorAll('.preview');

document.querySelectorAll('.slike-container .slika').forEach(slika =>{
  slika.onclick = () =>{
    previewContainer.style.display = 'flex';
    let name = slika.getAttribute('data-name');
    previewBox.forEach(preview =>{
      let target = preview.getAttribute('data-target');
      if(name == target){
        preview.classList.add('active');
      }
    });
  };
});

previewBox.forEach(close =>{
  close.querySelector('.fa-times').onclick = () =>{
    close.classList.remove('active');
    previewContainer.style.display = 'none';
  };
});