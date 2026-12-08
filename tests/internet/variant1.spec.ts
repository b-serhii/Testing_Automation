import {test,expect} from './fixtures';
for(const lastFirst of [false,true]){
 test(lastFirst?'видаляємо останній, а потім перший':'видаляємо два перші елементи',async ({addRemovePage:p})=>{await p.open();await expect(p.deleteButtons).toHaveCount(0);for(let i=1;i<=5;i++){await p.addElement();await expect(p.deleteButtons).toHaveCount(i);}if(lastFirst)await p.removeLast();else await p.removeFirst();await expect(p.deleteButtons).toHaveCount(4);await p.removeFirst();await expect(p.deleteButtons).toHaveCount(3);});
}
