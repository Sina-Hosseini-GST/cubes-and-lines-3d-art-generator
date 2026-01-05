import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
// import * as dat from 'lil-gui'
import gsap from 'gsap'

// const gui = new dat.GUI()

const canvas = document.querySelector('canvas.webgl')

const scene = new THREE.Scene()

const raycaster = new THREE.Raycaster()

const size = 1
const cubeGeometry = new THREE.BoxGeometry(size, size, size)
const cubeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true })
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial)
scene.add(cube)

let meshes= []
let lines = []
const groupArray = []

const mouse = new THREE.Vector2()
window.addEventListener('mousemove', (event) => {
    mouse.x = event.clientX / sizes.width * 2 - 1
    mouse.y = - (event.clientY / sizes.height) * 2 + 1
    // const color = '#000000'.replace(/0/g,function(){return (~~(Math.random()*16)).toString(16)})
    // scene.background = new THREE.Color(color)
})

window.addEventListener('click', () => {
    if(currentIntersect)
    {
        currentIntersect.object.material.color.r = 1
        currentIntersect.object.material.color.g = 1
        currentIntersect.object.material.color.b = 1

        objectsToTest = objectsToTest.filter((item) => {
            return item != currentIntersect.object
        })

        const positionX = currentIntersect.object.position.x
        const positionY = currentIntersect.object.position.y
        const positionZ = currentIntersect.object.position.z

        const width = currentIntersect.object.geometry.parameters.width / 2
        const height = currentIntersect.object.geometry.parameters.height / 2
        const depth = currentIntersect.object.geometry.parameters.depth / 2

        let signOne
        let signTwo
        let signThree

        for(let i = 0; i < 8; i++)
        {
            const newPositionX = (positionX + 5) * Math.random()
            const newPositionY = (positionY + 5) * Math.random()
            const newPositionZ = (positionZ + 5) * Math.random()

            const geometry = new THREE.BoxGeometry(width, height, depth)
            const material = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true })
            const mesh = new THREE.Mesh(geometry, material)

            mesh.position.set(positionX, positionY, positionZ)

            switch(i)
            {
                case 0:
                    signOne = + 1
                    signTwo = + 1
                    signThree = + 1
                    break
                case 1:
                    signOne = + 1
                    signTwo = + 1
                    signThree = - 1
                    break
                case 2:
                    signOne = + 1
                    signTwo = - 1
                    signThree = + 1
                    break
                case 3:
                    signOne = + 1
                    signTwo = - 1
                    signThree = - 1
                    break
                case 4:
                    signOne = - 1
                    signTwo = - 1
                    signThree = - 1
                    break
                case 5:
                    signOne = - 1
                    signTwo = - 1
                    signThree = + 1
                    break
                case 6:
                    signOne = - 1
                    signTwo = + 1
                    signThree = - 1
                    break
                case 7:
                    signOne = - 1
                    signTwo = + 1
                    signThree = + 1
                    break
            }
            
            gsap.to(mesh.position, {duration: .375, x: newPositionX * signOne})
            gsap.to(mesh.position, {duration: .375, y: newPositionY * signTwo})
            gsap.to(mesh.position, {duration: .375, z: newPositionZ * signThree})

            const points = []

            const pointOneX = positionX
            const pointOneY = positionY
            const pointOneZ = positionZ
        
            const pointTwoX = newPositionX * signOne
            const pointTwoY = newPositionY * signTwo
            const pointTwoZ = newPositionZ * signThree
        
            points.push(new THREE.Vector3( pointOneX, pointOneY, pointOneZ ))
            points.push(new THREE.Vector3( pointTwoX, pointTwoY, pointTwoZ ))

            const lineGeometry = new THREE.BufferGeometry().setFromPoints(points)
            const lineMaterial = new THREE.LineBasicMaterial({ color: Math.random() * 0xffffff })
            const line = new THREE.Line(lineGeometry, lineMaterial)

            objectsToTest.push(mesh)

            meshes.push(mesh)
            lines.push(line)

            const group = new THREE.Group()
            group.add(mesh, line)
            groupArray.push(group)
            scene.add(group)
        }

    }
})

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () => {
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 4
scene.add(camera)

const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

const clock = new THREE.Clock()

let currentIntersect = null
let objectsToTest = [cube]

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)

    raycaster.setFromCamera(mouse, camera)

    const intersects = raycaster.intersectObjects(objectsToTest)

    if(intersects.length)
    {
        currentIntersect = intersects[0]
    }
    else
    {
        currentIntersect = null
    }

    for(const intersect of intersects)
    {
        intersect.object.material.color.set(0xffff00)
    }

    for(const object of objectsToTest)
    {
        if(!intersects.find(intersect => intersect.object === object))
        {
            object.material.color.set(0xffffff)
        }
    }
}

tick()