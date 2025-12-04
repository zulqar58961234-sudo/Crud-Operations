import GetSingleData from "@/app/component/update"
import GetId from "@/operations/change"
import GetData from "@/operations/read"


export default async function SingleData({params}){
    if(!params.id){
        return <div>id is required</div>
    }
    const data = await GetId(params.id)
 return(
    <GetSingleData data= {data} />
)}