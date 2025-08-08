import React,{useState,useContext,useEffect  } from 'react';
import { FirebaseContext } from '../../store/Context';
import Heart from '../../assets/Heart';
import './Post.css';
import { PostContext } from '../../store/PostContext';
import { useHistory } from 'react-router-dom'
import { AuthContext } from '../../store/Context';

function Posts() {
          const firebase=useContext(FirebaseContext)
          const {user}=useContext(AuthContext)
          const [products,setProducts] = useState([])
          const [recommend,setRecommend] = useState([])
          const {setPostDetails} = useContext(PostContext)
          const history=useHistory()
          useEffect(()=>{
            firebase.firestore().collection('products').get().then((snapshot)=>{
              const allPost = snapshot.docs.map((product)=>{
                return {
                  ...product.data(),
                  id:product.id
                }
              })
              setProducts(allPost)
            })
          },[])

          //recommendation
          useEffect(()=>{
            firebase.firestore().collection('products').get().then((snapshot)=>{
              console.log("this is data"+snapshot.docs[0]);
               const firstDoc = snapshot.docs[0];
      const firstProduct = {
        ...firstDoc.data(),
        id: firstDoc.id
      };
      console.log("First product:", firstProduct);
      setRecommend(firstProduct)

            })
          },[])

  return (
    <div className="postParentDiv">
      <div className="moreView">
        <div className="heading">
          <span>Quick Menu</span>
          <span>View more</span>
        </div>
        <div className="cards">

          {products.map(product=>{
            return (
         
          <div
            className="card"
            onClick={()=>{
              setPostDetails(product)
               history.push("/view")
            }}
           
          >
            <div className="favorite">
              <Heart></Heart>
            </div>
            <div className="image">
              <img src={product.url || "https://www.uvdesigns.ca/wp-content/themes/uvdesigns2025/img/no_image.jpg"} alt="IMAGE NOT FOUND" />   {/*//image not get because of firebase storage purchase problem */}
            </div>
            <div className="content">
              <p className="rate">&#x20B9; {product.price}</p>
              <span className="kilometer">{product.category}</span>
              <p className="name"> {product.name}</p>
            </div>
            <div className="date">
              <span>{product.createdAt}</span>
            </div>
          </div> )

             })}
        </div>
      </div>

      {user &&
      <div className="recommendations">
        <div className="heading">
          <span>Fresh recommendations</span>
        </div>
        <div className="cards">
          <div className="card">
            <div className="favorite">
              <Heart></Heart>
            </div>
            <div className="image">
              <img src={recommend.url} alt="IMAGE NOT FOUND" /> 
            </div>
            <div className="content">
              <p className="rate">&#x20B9; {recommend.price}</p>
              <span className="kilometer">{recommend.category}</span>
              <p className="name"> {recommend.name}</p>
            </div>
            <div className="date">
              <span>{recommend.createdAt}</span>
            </div>
          </div>
        </div>
      </div> }
    </div>
  );
}

export default Posts;
