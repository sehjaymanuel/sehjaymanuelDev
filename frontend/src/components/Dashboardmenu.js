 const DashboardMenu = {
    render:(props) =>{
        return`
        <div class= "dashboard-menu">
           <ul>
             <li class="${props.selected === 'dashboard' ? 'selected' : ''}">
               <a href ="#/dashboard">Dashboard </a>
             </li>
             <li class="${props.selected === 'orders' ? 'selected' : ''}">
               <a href ="#/orderlist">Orders </a>
             </li>
             <li class="${props.selected === 'products' ? 'selected' : ''}">
               <a href ="#/productslist">Products </a>
             </li>
             <li class="${props.selected === 'category' ? 'selected' : ''}">
               <a href ="#/categorieslist">Category </a>
             </li>
             <li class="${props.selected === 'visitor' ? 'selected' : ''}">
               <a href ="#/dailyvisit">visitors</a>
             </li>
             <li class="${props.selected === 'users' ? 'selected' : ''}">
               <a href ="#/userslist">users </a>
             </li>
             <li class="${props.selected === 'Stock-history' ? 'selected' : ''}">
               <a href ="#/stockhistory">Stock-history </a>
             </li>
             <li class="${props.selected === 'sendnewsletter' ? 'selected' : ''}">
               <a href ="#/sendnewsletter">Send Message </a>
             </li>
             <li class="${props.selected === 'Subscribers' ? 'selected' : ''}">
               <a href ="#/subscribers">Subscribers</a>
             </li>

             </ul>
          </div>
        `;
    },
 };

 export default DashboardMenu;