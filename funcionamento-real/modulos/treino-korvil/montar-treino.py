#!/usr/bin/env python3
"""K-TP treino-korvil montar-treino: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-TP","categoria":"treino-korvil","funcao":"montar-treino","resultado":"montar-treino: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
