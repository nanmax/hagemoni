package main

import (
	"fmt"
)

type Product struct {
	Name  string
	Price float64
}

func (p Product) GetPriceWithTax(taxRate float64) float64 {
	return p.Price + (p.Price * taxRate)
}

func main() {
	product := Product{
		Name:  "Laptop",
		Price: 1200.0,
	}

	priceWithTax := product.GetPriceWithTax(0.07)
	fmt.Println("Product:", product.Name)
	fmt.Println("Price with tax:", priceWithTax)

	fmt.Println("------------------")
}
