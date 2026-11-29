import React from 'react'

function withAuth(Component) {
  return  function(props){
    // console.log(props);
    let isLoggedin = true
    if(isLoggedin){
        return <Component {...props}/>
    }
    return <p>Please Login to acess the dashboard</p>
  }
}

export default withAuth