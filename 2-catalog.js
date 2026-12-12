/* OrvixFlex catalog. All plan names, INR prices, billing periods and specs live here. */
window.ORVIX_CATALOG = {
  discord: 'https://discord.gg/DyBkPZarz3',
  domainPeriod: 'yr',
  domains: [['.site',200],['.fun',210],['.shop',220],['.store',220],['.lol',370],['.xyz',380],['.online',380],['.cloud',380],['.in',950],['.org',1020],['.live',1040],['.net',2200],['.io',5020]],
  services: [
    {id:'minecraft',title:'Minecraft Hosting',eyebrow:'GAME SERVERS', description:'Host a world for friends or build a home for your community. Java and Bedrock supported.',period:null, sample:false, specs:['RAM','CPU','Disk'],plans:[
      ['Starter',25,'2GB','70%','5GB'],['Basic',50,'4GB','100%','10GB'],['Standard',80,'6GB','100%','10GB'],['Advanced',120,'8GB','200%','20GB'],['Pro',170,'12GB','200%','25GB'],['Premium',250,'16GB','300%','30GB'],['Ultra',350,'24GB','400%','40GB'],['Extreme',450,'32GB','600%','50GB'],['Ultimate',600,'64GB','1000%','100GB']
    ]},
    {id:'vps',title:'VPS Hosting',eyebrow:'VIRTUAL SERVERS',description:'Intel Platinum 8269CY servers for apps, APIs and custom stacks. Each plan lists one dedicated IPv4.',period:'month',sample:false,specs:['RAM','vCore','Storage','Dedicated IPv4'],plans:[['VPS-1',150,'8GB','2','40GB','1'],['VPS-2',200,'16GB','4','80GB','1'],['VPS-3',450,'32GB','8','160GB','1'],['VPS-4',600,'48GB','12','200GB','1'],['VPS-5',800,'64GB','14','256GB','1']]},
    {id:'web',title:'Web Hosting',eyebrow:'SHARED HOSTING',description:'A straightforward starting point for portfolios, blogs and small business sites.',period:'month',sample:true,specs:['Sites','Storage','Databases'],plans:[['Web Start',79,'1','5 GB','1'],['Web Plus',149,'3','15 GB','5'],['Web Pro',249,'8','30 GB','10']]},
    {id:'bot',title:'Bot Hosting',eyebrow:'BACKGROUND WORKERS',description:'A home for Discord bots and the small services that keep a community running.',period:'month',sample:true,specs:['RAM','CPU','Storage'],plans:[['Bot Start',49,'512 MB','50%','2 GB'],['Bot Plus',89,'1 GB','100%','5 GB'],['Bot Pro',159,'2 GB','150%','10 GB']]}
  ]
};
