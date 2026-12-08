const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const Post = require("../models/Post");


router.post ("/", async (req,res)=>{
    const newPost =    new Post(req.body);
    try{
        const savedPost =  await newPost.save();
        res.status(200).json(savedPost); 

    }catch(err){
        console.log(err)
      return  res.status(500).json(err)
    }
});
//update
router.put("/:id", async (req,res)=>{
    try{
        const post = await  Post.findById(req.params.id);
      if (post.username===req.body.username){
        try{
           const updatedPost = await    Post.findByIdAndUpdate(req.params.id,{
            $set:req.body,
           },{new:true})
          return res.status(200).json(updatedPost)
        }catch(err){
            res.status(500).json(err)
        }
      }else{
        res.status(400).json("you can only update you post")
      }

    }catch(err){
        res.status(500).json(err)
    }
});

// delete


router.delete("/:id", async (req,res)=>{
    try{
        const post = await  Post.findById(req.params.id);
      if (post.username===req.body.username){
        try{
         await Post.findByIdAndDelete(req.params.id);
           res.status(200).json("post has been deleted ")
        }catch(err){
            res.status(500).json(err)
            console.log(err)
        }
      }else{
        res.status(400).json("you can only delete you post")
      }

    }catch(err){
        res.status(500).json(err)
        console.log(err)
    }
});

//get
router.get ("/:id",async (req,res)=>{
    
    try{
     const post =await Post.findById(req.params.id);
   
     res.status(200).json(post);
    }
    catch(err){
        res.status(400).json(err)
        console.log(err)
    }
    
  
})
//get all the post

router.get ("/",async (req,res)=>{
    const username = req.query.user;
    const catName = req.query.cat;
    
    try{
        let posts;
        if(username){
        posts =await Post.find({username});
        }else if(catName){
            posts = await Post.find({categories:{
                $in:[catName]
            }});
        }else{
            posts =await  Post.find();
        }
    
   
    return  res.status(200).json(posts);
    
    }
    catch(err){
        console.log(err)
     return   res.status(400).json(err)
    }
    
  
})







module.exports = router;