    let iform1 = document.querySelector("#iform1");
    //input form 1
    let iform2 = document.querySelector("#iform2");
    //input form 2
    let submit = document.querySelector("#submit");
    //Button submit
    let ol =document.querySelector("#history");
    //ul list
    let data = JSON.parse(localStorage.getItem("riwayat")) || [];

    function tampilkanlist(historical){
        
          let li = document.createElement("li");
          let tanggal = new Date(historical.tampil2);
          let tanggalawal = tanggal.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          });
          let namaHari = [
            "Minggu",
            "Senin",
            "Selasa",
            "Rabu",
            "Kamis",
            "Jumat",
            "Sabtu",
          ];
          let hasilhari = namaHari[tanggal.getDay()];
          let list = document.createElement("span");
          list.textContent =
            historical.tampil1 + " | " + hasilhari + " " + tanggalawal;
          let checklist = document.createElement("input");
          checklist.type = "checkbox";
          let dlist = document.createElement("div");
          dlist.id = "dlist";
          let del = document.createElement("button");
          del.id = "del";
          del.textContent = "Delete";
          del.addEventListener("click", () => {
              li.remove();
              data = data.filter((item) => {
                  return item.id !== historical.id;
                });
                localStorage.setItem("riwayat", JSON.stringify(data));    
          });

          
          dlist.appendChild(list);
          dlist.appendChild(checklist);
          dlist.appendChild(del);
          li.appendChild(dlist);
          ol.appendChild(li);
          
          checklist.id="checklist"
          
          checklist.addEventListener("change",()=>{
              if(checklist.checked){
                  list.style.textDecoration="line-through";
                }else{
                    list.style.textDecoration = "none";
                }
                
            });
            
        }

    submit.addEventListener("click", ()=>{
        
         if (iform1.value.trim() === "") {
           alert("Wajib mengisi Kegiatan");
           return;
         }
         if (iform2.value.trim() === "") {
           alert("Wajib Mengisi Tanggal Kegiatan");
           return;
        }
        let historical = {
        id: Date.now(),
        tampil1: iform1.value,
        tampil2: iform2.value
        }
        //buat variabel untuk menampung inputan

        data.push(historical);

        localStorage.setItem("riwayat",JSON.stringify(data));
        //buat variabel untuk menyetel agar di simpan ke local storage

        //let keep1 =localStorage.getItem("tampil1")|| [];
        //let keep2 =localStorage.getItem("tampil2")|| [];
        //buat variabel untuk mengambil item dari local storage
        iform1.value = "";
        iform2.value = "";

        tampilkanlist(historical);
    });



    //membuat enter = kirim
    [iform1,iform2].forEach(input => {
        input.addEventListener("keydown",(event)=>{
            if(event.key === "Enter"){
            event.preventDefault();
            submit.click()}
        })
    })

    data.forEach((item) => {
      tampilkanlist(item);
    });


