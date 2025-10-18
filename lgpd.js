const btnLgpd = document.querySelector('#btn-lgpd');
const conteudoLgpd = document.querySelector('#conteudo-lgpd');

//informaçao removida de "estou ciente"//

//console.log(localStorage.getItem('fechouLGPD'));

if(localStorage.getItem('fechouLGPD') != null){
    conteudoLgpd.style.display='none';
}


//ao clicar nesse botão, execute essa função//
btnLgpd.addEventListener('click',function(){
    conteudoLgpd.style.display = 'none';
    
    //registar no navegador informações e só acontece quando clicar no botão//
    localStorage.setItem('fechouLGPD','Sim'); //histórico de navegação//
});



