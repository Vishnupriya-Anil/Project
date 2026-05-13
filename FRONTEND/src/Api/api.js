const baseurl = "http://localhost:3000"


export const getdata = async()=>{
    const api = await fetch(`${baseurl}/blog/allposts`)
    return api.json()
}