<?php
$conn=mysqli_connect("localhost","root","");
$sql="CREATE DATABASE IF NOT EXISTS app_db";
mysqli_query($conn,$sql);

mysqli_select_db($conn,"app_db");

$tab="CREATE TABLE IF NOT EXISTS User(
    name VARCHAR(100),
    pass VARCHAR(100),
    email VARCHAR(100)
)";
if(mysqli_query($conn,$tab)){
    echo "تم انشاء بنجاح" ;
}else{
    echo "error " . mysqli_error($conn);
}


