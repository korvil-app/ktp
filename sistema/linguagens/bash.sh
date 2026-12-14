#!/usr/bin/env bash
# K-TP em Bash — imc = peso / altura^2
calcularimc() { echo $(( $1 + $2 )); }
echo "K-TP: $(calcularimc 2 3)"
