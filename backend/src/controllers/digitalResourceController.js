const prisma = require("../config/prisma");

const getResources = async (req, res) => {
  try {
    const resources = await prisma.digitalResource.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(resources);
  } catch (error) {
    console.error("Get resources error:", error);

    res.status(500).json({
      message: "Failed to fetch digital resources",
    });
  }
};

const getResourceById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        message: "Invalid resource ID",
      });
    }

    const resource = await prisma.digitalResource.findUnique({
      where: { id },
    });

    if (!resource) {
      return res.status(404).json({
        message: "Digital resource not found",
      });
    }

    res.json(resource);
  } catch (error) {
    console.error("Get resource error:", error);

    res.status(500).json({
      message: "Failed to fetch digital resource",
    });
  }
};

const createResource = async (req, res) => {
  try {
    const {
      title,
      description,
      resourceUrl,
      type,
    } = req.body;

    if (!title || !resourceUrl || !type) {
      return res.status(400).json({
        message: "Title, resource URL and type are required",
      });
    }

    const resource = await prisma.digitalResource.create({
      data: {
        title,
        description,
        resourceUrl,
        type,
      },
    });

    res.status(201).json({
      message: "Digital resource created successfully",
      resource,
    });
  } catch (error) {
    console.error("Create resource error:", error);

    res.status(500).json({
      message: "Failed to create digital resource",
    });
  }
};

const updateResource = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        message: "Invalid resource ID",
      });
    }

    const existingResource = await prisma.digitalResource.findUnique({
      where: { id },
    });

    if (!existingResource) {
      return res.status(404).json({
        message: "Digital resource not found",
      });
    }

    const {
      title,
      description,
      resourceUrl,
      type,
    } = req.body;

    const resource = await prisma.digitalResource.update({
      where: { id },
      data: {
        title,
        description,
        resourceUrl,
        type,
      },
    });

    res.json({
      message: "Digital resource updated successfully",
      resource,
    });
  } catch (error) {
    console.error("Update resource error:", error);

    res.status(500).json({
      message: "Failed to update digital resource",
    });
  }
};

const deleteResource = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        message: "Invalid resource ID",
      });
    }

    const existingResource = await prisma.digitalResource.findUnique({
      where: { id },
    });

    if (!existingResource) {
      return res.status(404).json({
        message: "Digital resource not found",
      });
    }

    await prisma.digitalResource.delete({
      where: { id },
    });

    res.json({
      message: "Digital resource deleted successfully",
    });
  } catch (error) {
    console.error("Delete resource error:", error);

    res.status(500).json({
      message: "Failed to delete digital resource",
    });
  }
};

module.exports = {
  getResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource,
};