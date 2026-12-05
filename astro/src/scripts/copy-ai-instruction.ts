/** Copy the generated instruction without sending it to any AI service. */
export async function copyAIInstruction(value:string):Promise<boolean>{
  try{await navigator.clipboard.writeText(value);return true}
  catch{
    const field=document.createElement('textarea');
    field.value=value;field.style.cssText='position:fixed;left:-9999px;top:0';
    document.body.append(field);field.select();
    let ok=false;
    try{ok=document.execCommand('copy')}catch{}finally{field.remove()}
    if(!ok)window.prompt(document.documentElement.lang.startsWith('en')?'Copy this instruction:':'请手动复制以下指令：',value);
    return ok;
  }
}
