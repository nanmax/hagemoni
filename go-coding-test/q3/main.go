package main

import "fmt"

func main() {
	inventory := map[string]int{
		"Apple":  10,
		"Banana": 5,
		"Orange": 0,
	}

	for productName, quantity := range inventory {
		if quantity == 0 {
			fmt.Println(productName, "is out of stock.")
		} else {
			fmt.Println(productName, "has", quantity, "items.")
		}
	}
}
