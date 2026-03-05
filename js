function data() {

  n = document.getElementById("name").value;
  m = document.getElementById("mail").value;
  a = document.getElementById("adr").value;
  p = document.getElementById("phn").value;

  console.info("name  :--" + n);
  console.info("mail  :--" + m);
  console.info("adderes  :--" + a);
  console.info("phn no :--" + p);}


//gas fuction  
function gas() {
  const myCheckbox = document.getElementById('gas');

  const isChecked = myCheckbox.checked;

  console.log("no gas :--" + isChecked);};


//other fuction
function other() {
  const myCheckbox = document.getElementById('other');

  const isChecked = myCheckbox.checked;

  console.log("other problem :--" + isChecked);
};

//dismentel fuction
function dismentel() {
  const myCheckbox = document.getElementById('dismentel');

  const isChecked = myCheckbox.checked;

  console.log(" dismentel requrad :--" + isChecked);
};


//install fuction
function install() {
  const myCheckbox = document.getElementById('install');

  const isChecked = myCheckbox.checked;

  console.log(" install requrad :--" + isChecked);
};


//water leackeg fuction
function water() {
  const myCheckbox = document.getElementById('water');

  const isChecked = myCheckbox.checked;

  console.log(" water-leackeg problim :--" + isChecked);
};


//cooling
function cooling() {
  const myCheckbox = document.getElementById('cooling');

  const isChecked = myCheckbox.checked;

  console.log("cooling problim :--" + isChecked);
};


function myFun() {
  alert("Advanced jet cleaning of indoor unit and outdoor unit.\n" + "Jet-spray cleaning of ourter unit.\n" +
    "Final checks & post-service cleaning cost-effectively.\n "+
    " repair services");
}


function filling() {
  alert("First check the compressor and copper pipes.\n" +
    "Fill Gas according to air conditioner.\n" +
    "Check leakage after refill gas.\n" +
    "cost-effectively repair services.\n" +
    "3month guarantee for repair (terms and conditions)");
}

function pipe() {
  alert("Reliable and secure pipe installation .\n"+
    "under ground pipeing installation .\n" +
    " for optimal AC performance."
  );
}

function instal() {
  alert(" Installation is done precisely your vantilation system will give ideal cooling.\n" +
    "Window ac installation.\n " + "Split ac installation.\n " +
    "Cassaate ac installation.\n" + "Ductable ac installation"
  )
};


// Get elements Contect from
const loginBtn = document.getElementById('loginBtn');
const modal = document.getElementById('loginModal');
const closeBtn = document.getElementsByClassName('close')[0];

// Open modal on button click
loginBtn.onclick = function() {
  modal.style.display = 'block';
}

// Close modal on clicking close (x)
closeBtn.onclick = function() {
  modal.style.display = 'none';
}

// Close modal when clicking outside the modal content
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = 'none';
  }
}