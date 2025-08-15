main()

async function main() {
    fixRandomImages()
}

function fixRandomImages() {
    document.querySelectorAll('img[src="random"]').forEach((img, i) => {
        img.src = `https://picsum.photos/seed/x${i}/500/500`
    })
}