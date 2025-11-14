import 'package:flutter/material.dart';
import 'package:percent_indicator/percent_indicator.dart';

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  double? bmiValue;
  TextEditingController heightController = TextEditingController();
  TextEditingController weightController = TextEditingController();
  @override
  Widget build(BuildContext context) {
    return SafeArea(child: Scaffold(body: bmiValue==null ? buildInputUi():buildOutputUi()));
  }

  Widget buildInputUi() {
    return Column(
      children: [
        TextField(
          controller: heightController,
          decoration: InputDecoration(hintText: "Enter your height in cm"),
        ),
        TextField(
          controller: weightController,
          decoration: InputDecoration(hintText: "Enter your weight"),
        ),
        MaterialButton(onPressed: calculateBmi, child: Text("calculate")),
      ],
    );
  }

  void calculateBmi() {
     //BMI Formula: weight (kg) / [height (m)]^2
    double h = double.tryParse(heightController.text)!/100;
    double w = double.tryParse(weightController.text)!;
   
    setState(() {
       bmiValue = w / (h*h);
    print("BMI : $bmiValue");
    });
  }
  Widget buildOutputUi() {
    return Column(
      children: [
        Text("$bmiValue"),
        LinearPercentIndicator(percent: bmiValue! /100),

        MaterialButton(
          color: const Color.fromARGB(255, 113, 113, 199),
          onPressed: checkAnother,
          child: Text("Check Another"),
        )
      ],
    );
  }

  void checkAnother() {
    setState(() {
      heightController.text = "";
      weightController.text = "";
      bmiValue = null;
    });
  }
}
