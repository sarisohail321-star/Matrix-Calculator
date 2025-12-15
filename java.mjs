
function addition_matrix() {

    let arr3 = []
    let arr4 = []

    arr3[0] = document.getElementById("matrix-13").value
    arr3[1] = document.getElementById("matrix-14").value
    arr3[2] = document.getElementById("matrix-15").value
    arr3[3] = document.getElementById("matrix-16").value
    arr3[4] = document.getElementById("matrix-17").value
    arr3[5] = document.getElementById("matrix-18").value
    arr3[6] = document.getElementById("matrix-19").value
    arr3[7] = document.getElementById("matrix-20").value
    arr3[8] = document.getElementById("matrix-21").value
    
    arr3[0] = document.getElementById("matrix-22").value
    arr3[1] = document.getElementById("matrix-23").value
    arr3[2] = document.getElementById("matrix-24").value
    arr4[3] = document.getElementById("matrix-25").value
    arr4[4] = document.getElementById("matrix-26").value
    arr4[5] = document.getElementById("matrix-27").value
    arr4[6] = document.getElementById("matrix-28").value
    arr4[7] = document.getElementById("matrix-29").value
    arr4[8] = document.getElementById("matrix-30").value

    let result = []

    result[0] = Number(arr3[0]) + Number(arr4[0])
    result[1] = Number(arr3[1]) + Number(arr4[1])
    result[2] = Number(arr3[2]) + Number(arr4[2])
    result[3] = Number(arr3[3]) + Number(arr4[3])
    result[4] = Number(arr3[4]) + Number(arr4[4])
    result[5] = Number(arr3[5]) + Number(arr4[5])
    result[6] = Number(arr3[6]) + Number(arr4[6])
    result[7] = Number(arr3[7]) + Number(arr4[7])
    result[8] = Number(arr3[8]) + Number(arr4[8])

    document.getElementById("matrix-31").value = result[0]
    document.getElementById("matrix-32").value = result[1]
    document.getElementById("matrix-33").value = result[2]
    document.getElementById("matrix-34").value = result[3]
    document.getElementById("matrix-35").value = result[4]
    document.getElementById("matrix-36").value = result[5]
    document.getElementById("matrix-37").value = result[6]
    document.getElementById("matrix-38").value = result[7]
    document.getElementById("matrix-39").value = result[8]
    
    
}