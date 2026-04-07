const username = document.getElementById("username")
//const email = document.getElementById("email")
const tombolSubmit = document.getElementById("tombol")
const namaEror = document.getElementById("namaEror")
const passwordEror = document.getElementById("passwordEror")

username.addEventListener('input', function(){
    if (username.value !== ""){
        namaEror.innerText = "";
    } else {
        namaEror.innerText = "Nama tidak boleh kosong"
    }
})

password.addEventListener('input', function(){
    if (password.value.length >= 5){
        passwordEror.innerText = "";
    } else {
        passwordEror.innerText = "Password minimal 5 karakter"
    }
})

tombolSubmit.addEventListener('click', function(){
    if (username.value === ""){
        namaEror.innerText = "Nama tidak boleh kosong";
    } else if (password.value.length < 5){
        passwordEror.innerText = "Password minimal 5 karakter";
    } else {
            alert("Data Anda sudah berhasil disimpan")
    }
})

