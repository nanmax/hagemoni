package main

import (
	"errors"
	"fmt"
)

func CalculateAverage(numbers []int) (float64, error) {
	if len(numbers) == 0 {
		return 0.0, errors.New("cannot calculate average of an empty slice")
	}

	total := 0

	for _, number := range numbers {
		total += number
	}

	average := float64(total) / float64(len(numbers))

	return average, nil
}

func main() {
	numbers := []int{10, 20, 30, 40}

	fmt.Println("Data:", numbers)

	average, err := CalculateAverage(numbers)
	if err != nil {
		fmt.Println("Error:", err)
	} else {
		fmt.Println("Average:", average)
	}

	emptyNumbers := []int{}

	fmt.Println("Data:", emptyNumbers)
	emptyAverage, err := CalculateAverage(emptyNumbers)
	if err != nil {
		fmt.Println("Error:", err)
	} else {
		fmt.Println("Average:", emptyAverage)
	}
}
