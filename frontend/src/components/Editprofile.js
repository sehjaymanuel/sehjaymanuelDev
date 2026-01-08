import { update } from "../api.js";
import { getUserInfo, setUserInfo } from "../localStorage.js";
import { hideloading, showloading } from "../util.js";

 
 const EditScreen = {
  after_render: () => {
   
   document.getElementById("profile-form")
     .addEventListener("submit", async (e) => {
       e.preventDefault();
       showloading();
 
       const name = document.getElementById('name').value;
       const email = document.getElementById('email').value;
       const password = document.getElementById('password').value;
 
       if (!name || !email) {
         showMessage("Name and email are required");
         hideloading();
         return;
       }
 
       try {
         const data = await update({ name, email, password: password || undefined });
         hideloading();
 
         if (data.error) {
           showMessage(data.error);
         } else {
           setUserInfo(data);
            showMessage("Profile updated successfully ✅");
            setTimeout(() => {
           document.location.hash = '/';
         }, 1500);
        }
       } catch (error) {
         console.error('Profile update error:', error);
         hideloading();
         showMessage('An error occurred. Please try again.');
       }
     });
 },
 
 
   render: () => {
     const { name , email } = getUserInfo();
     if(!name) {
       document.location.hash = '/';
       return '';
     }
    
 
     return `
      
     
 
      
             <div class="form-container">
         <form id="profile-form">
           <ul class="form-items">
             <li><h1>Edit Profile</h1></li>
             <li>
               <label for="name">Name</label>
               <input type="text" name="name" id="name" value="${name}" />
             </li>
             <li>
               <label for="email">Email</label>
               <input type="email" name="email" id="email" value="${email}"/>
             </li>
             <li>
               <label for="password">Password</label>
               <input type="password" name="password" id="password" required />
             </li>
             <li>
               <button type="submit" class="primary">Update</button>
             </li>
            
            
           </ul>
         </form>
       </div>
     `;
   }
 };
 
 export default EditScreen;
 
 
      
     
  
 
      
          
 
 
 
      
     