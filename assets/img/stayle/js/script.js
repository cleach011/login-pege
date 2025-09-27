function jonatish() {
  let pasport = document.querySelector('#pasport').value
  let parol = document.querySelector('#parol').value
  
  // if (!pasport) {
  //   alert('pasportn kritish shart')
  //   return
  // }

  // if (parol.length < 8) {
  //   alert('nma hohlayapsan hato yozib')
  //   return
  // }

  // if (!/[0-9]/.test(parol)) {
  //   alert('1 dona bolsaham son bolsh kerak')
  //   return
  // }

  // if (!/[A-Z]/.test(parol)) {
  //   alert('1 dona bolsaham kota harf  bolsh kerak')
  //   return
  // }
 var  loginLocal = localStorage.getItem("pasport");
 var  passwordLocal = localStorage.getItem("parol")

  if (pasport == loginLocal && parol == passwordLocal) {
    alert('togri')
  } else {
    alert('hato')
  }
  
}
function  otkazish() {
  var pasport = document.querySelector('#pasport').value;
  var parol = document.querySelector('#parol').value;
  var neym = document.querySelector('#neym').value;
  var familya = document.querySelector('#familya').value;
  var yosh = document.querySelector('#yosh').value;

  localStorage.setItem("pasport" ,pasport);
  localStorage.setItem("parol" ,parol);
  localStorage.setItem("name" ,neym);
  localStorage.setItem("familiya" ,familya);
  localStorage.setItem("yosh",yosh);
  
  window.location.href = "/";

}