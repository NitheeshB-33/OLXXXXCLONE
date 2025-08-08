// import React,{useState,useContext, useEffect } from 'react';

// import './View.css';
// import { PostContext } from '../../store/PostContext';
// import { FirebaseContext } from '../../store/Context';
// function View() {
//   const [userDetails,setUserDetails] = useState()
//   const {postDetails} =useContext(PostContext)
//   const firebase =useContext(FirebaseContext)
//   useEffect(()=>{
//     const {userId} = postDetails
//     firebase.firestore().collection('users').where('id','==',userId).get().then((res)=>{
//       res.forEach(doc=>{
//         setUserDetails(doc.data())
//       })
//     })
//   },[])


//   return (
//     <div className="viewParentDiv">
//       <div className="imageShowDiv">
//         <img
//           src="../../../Images/R15V3.jpg"
//           alt=""
//         />
//       </div>
//       <div className="rightSection">
//         <div className="productDetails">
//           <p>&#x20B9; {postDetails.price} </p>
//           <span>YAMAHA R15V3</span>
//           <p>Two Wheeler</p>
//           <span>Tue May 04 2021</span>
//         </div>
//       {userDetails &&  <div className="contactDetails">
//           <p>Seller details</p>
//           <p>{userDetails.username}</p>
//           <p>{userDetails.phone}</p>
//         </div> }
//       </div>
//     </div>
//   );
// }
// export default View;

import React, { useState, useContext, useEffect } from 'react';
import './View.css';
import { PostContext } from '../../store/PostContext';
import { FirebaseContext } from '../../store/Context';

function View() {
  const [userDetails, setUserDetails] = useState(null);
  const { postDetails } = useContext(PostContext);
  const firebase = useContext(FirebaseContext);

  // only fetch userDetails when postDetails is available
  useEffect(() => {
    if (postDetails && postDetails.userId) {
      firebase.firestore().collection('users')
        .where('id', '==', postDetails.userId)
        .get()
        .then((res) => {
          res.forEach((doc) => {
            setUserDetails(doc.data());
          });
        });
    }
  }, [postDetails, firebase]);

  //  Show this if postDetails is missing (ex: on page refresh)
  if (!postDetails) {
    return (
      <div className="viewParentDiv">
        <h2 style={{ color: 'red' }}>Product details not available</h2>
        <p>Please go back to the home page and select a product.</p>
      </div>
    );
  }

  return (
    <div className="viewParentDiv">
      <div className="imageShowDiv">
        <img
         src={postDetails.url || "https://www.uvdesigns.ca/wp-content/themes/uvdesigns2025/img/no_image.jpg"} alt="IMAGE NOT FOUND"
        />
      </div>
      <div className="rightSection">
        <div className="productDetails">
          <p>&#x20B9; {postDetails.price}</p>
          <span>{postDetails.name}</span>
          <p>{postDetails.category}</p>
          <span>{postDetails.createdAt}</span>
        </div>
        {userDetails && (
          <div className="contactDetails">
            <p>Seller details</p>
            <p>{userDetails.username}</p>
            <p>{userDetails.phone}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default View;

