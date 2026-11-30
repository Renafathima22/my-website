/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
  let ma = new Map()
  for (let i = 0; i<nums.length; i++){
    let diff = target - nums[i]
    if(ma.has(diff)){
        return [i,ma.get(diff)]
    }
    ma.set(nums[i],i)
  }  
};