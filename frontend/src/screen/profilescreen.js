import { getUserInfo, logout } from "../localStorage";



const profileScreen = {
 after_render: () => {

  document.querySelectorAll('.profile-link').forEach(link => {
  link.addEventListener('click', () => {
    const target = link.getAttribute('data-link');
    document.location.hash = target;
  });
});

  document.getElementById("signout-button")
  .addEventListener("click", ()=>{
    logout();
    document.location.hash = '/signin';
  }

  )
  
},


  render: () => {
    const { name , email } = getUserInfo();
    if(!name) {
      document.location.hash = '/signin';
      return '';
    }
   

    return `
     
      <section class="account-header">
        <h2>Account</h2>
        <div class="account-info">
          <p class="welcome-text">Welcome <span>${name}</span>!</p>
          <p class="email-text">${email}</p>
        </div>
      </section>

      <div class="balance-section">
        <p><i class="fa-solid fa-wallet"></i> Wallet balance: ₦ 0</p>
      </div>

      <div class="action-btns">
        <button id="live-chat" class="orange-btn">
          <i class="fa-solid fa-comments"></i> Start Live Chat
        </button>
      </div>

      <div class="profile-section">
        <h3>Need Assistance?</h3>
        <div class="profile-link" data-link="/help">
          <i class="fa-solid fa-circle-info"></i> Help & Support
          <span class="arrow">&rsaquo;</span>
        </div>

        <h3>My Account</h3>
        <div class="profile-link" data-link="/myorder">
          <i class="fa-solid fa-box"></i> Orders
          <span class="arrow">&rsaquo;</span>
        </div>
        <div class="profile-link" data-link="/inbox">
          <i class="fa-solid fa-envelope"></i> Inbox
          <span class="arrow">&rsaquo;</span>
        </div>
        <div class="profile-link" data-link="/reviews">
          <i class="fa-solid fa-star"></i> Ratings & Reviews
          <span class="arrow">&rsaquo;</span>
        </div>
        <div class="profile-link" data-link="/address">
          <i class="fa-solid fa-location-dot"></i>
            Addresses
          <span class="arrow">&rsaquo;</span>
        </div>
      
        <div class="profile-link" data-link="/edit">
          <i class="fa-solid fa-user-pen"></i> Edit Profile
          <span class="arrow">&rsaquo;</span>
        </div>
       
        <div class="profile-link" data-link="/view">
        <i class="fa-solid fa-eye"></i>Viewed Products
        <span class="arrow">&rsaquo;</span>
         </div>



        <button type="button" id="signout-button" class="primary">Signout</button>
      </div>

     
        
    
    `;
  }
};

export default profileScreen;


     
    
 

     
         



     
    