import { useParams } from "react-router"
export default function DiaryWritePage(){
     const {date}=useParams<{date:string}>()
     const isEdit = date !==undefined
    return(<h1>
        isEdit ? `${date}`
        </h1>)
}