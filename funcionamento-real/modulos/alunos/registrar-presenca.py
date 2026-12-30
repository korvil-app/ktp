#!/usr/bin/env python3
"""K-TP alunos registrar-presenca: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-TP","categoria":"alunos","funcao":"registrar-presenca","resultado":"registrar-presenca: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
