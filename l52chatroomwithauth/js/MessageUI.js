export class MessageUI{

     constructor(ul){
        this.ul =ul;
     }


    //  clear li 
     clearli(){
         this.ul.innerHTML = "";
     }


    // render li 

    renderli(dataObj){
         console.log(dataObj);


         const when = dateFns.formatDistance(dataObj.createdAt.toDate(),new Date(),{addSuffix:true});
         const htmllitag = `
         
          <li class="list-group-item">
                                    <span class="username">${dataObj.username}</span>
                                    <span class="message">${dataObj.message}</span>
                                    <div class="time">
                                         ${when}
                                    </div>
         </li> 
         
         `;

         this.ul.innerHTML += htmllitag;
    }
}



// 17MU 





// 3CR 