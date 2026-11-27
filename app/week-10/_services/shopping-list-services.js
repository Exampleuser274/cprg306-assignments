import { db } from "../_utils/firebase";
import {collection, getDocs, addDoc, query, doc} from    "firebase/firestore"

export async function getItems(userId) {
    const items = [];
    const itemsCollection = collection(db, "users", userId, "items");
    const itemsRead = await getDocs(itemsCollection);
    itemsRead.forEach((doc) => {
        items.push([doc.id,doc.data]);
    });
    return items;
}
export async function addItem(userId,item){
    const itemsCollection = collection(db, "users", userId, "items");
    const itemsAdd = await addDoc(itemsCollection,item);
    return itemsAdd.id;
}