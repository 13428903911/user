export function setMeta(title,description,keywords,icon) {   
  // 设置标题
  document.title = title;

  // 设置描述
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute('content', description);
  }

  // 设置关键词
  const metaKeywords = document.querySelector('meta[name="keywords"]');
  if (metaKeywords) {
    metaKeywords.setAttribute('content', keywords);
  }

   // 设置图标ico
  const webico = document.querySelector('link[rel="icon"]');
   if (webico) {
    webico.href = icon;
  }
}

export function dataConsole(){
 console.log(`%c                                                             
                ,----------------,              ,---------, 
           ,-----------------------,          ,"        ,"| 
         ,"                      ,"|        ,"        ,"  | 
        +-----------------------+  |      ,"        ,"    | 
        |  .-----------------.  |  |     +---------+      | 
        |  |                 |  |  |     | -==----'|      | 
        |  |  I LOVE YOU!    |  |  |     |         |      | 
        |  |  FROM %czaiyong.top/%c |  |  |/----|'---=    |      | 
        |  |  Copyright ©    |  |  |   ,/|==== ooo |      ; 
        |  |      ${new Date().getFullYear()}       |  |  |  // |(((( [33]|    ,"  
        |  ·-----------------'  |," .;'| |((((     |  ,"    
        +-----------------------+  ;;  | |         |,"      
           /_)______________(_/  //'   | +---------+        
      ___________________________/___  ',                   
     /  oooooooooooooooo  .o.  oooo /,   \,"-----------      
    / ==ooooooooooooooo==.o.  ooo= //   ,'\--{)B     ,"      
   /_==__==========__==_ooo__ooo=_/'   /___________,"       
   '-----------------------------'                          
`,'background-color:#CFFFFB','background-color:#CFFFFB;color: #0045FE;','background-color:#CFFFFB');
   
}