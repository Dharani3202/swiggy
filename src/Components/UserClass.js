import React from "react";
class UserClass extends React.Component
{   constructor(props)
    {
        super(props);
        this.state={
            userInfo:{
            name:"Hi",
            location:"hehe",
            avatar_url:"hkhk"
            },
        };
     
    }
   async componentDidMount()
    {
        const data=await fetch("https://api.github.com/users/akshaymarch7");
        const json=await data.json();
        console.log(json);
        this.setState({userInfo:json});

    }
    render()
    {
        const {name,location}=this.props;
        return(
             <div className="user-card">
             <h2>Name: {this.state.userInfo.name}</h2>
             <h3>Location: {this.state.userInfo.location}</h3>
             <h4>Contact: dharani@gmail.com</h4>
             <img src={this.state.userInfo.avatar_url}></img>
          </div>
        );
    }
}
export default UserClass;